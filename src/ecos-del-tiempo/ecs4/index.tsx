// ECS4 «Sus billetes eran perfectos» (Alves dos Reis) — Short em pé do Ecos del Tiempo (1080×1920, 30 fps). Composição
// EdtEcs4: filme (filme.tsx) + a frase do gancho escrita grande no 1º quadro e de novo no fim (laço) + cartão FOTO REAL do
// retrato de Reis + legenda palavra a palavra.
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile, useCurrentFrame } from "remotion";
import { Caption, Film, FPS } from "./motor";
import { Cartoes } from "./cartoes";
import type { Cartao } from "./cartoes";
import { FIM, PALAVRAS, SHOTS } from "./filme";

const clamp = (v: number) => Math.max(0, Math.min(1, v));

// a frase do gancho, grande, entre 10% e 24% da altura (fora da faixa da legenda): do quadro 0 até 3,2 s e de novo no fim.
// «POR ESO LO ATRAPARON» dá um soco em «atraparon» (2,09 s).
const Gancho: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const o = t < 5 ? 1 - clamp((t - 3.0) / 0.25) : clamp((t - 64.2) / 0.3);
  if (o <= 0) return null;
  const soco = t < 5 && t >= 2.09 ? 1 + 0.16 * Math.exp(-(t - 2.09) / 0.12) : 1;
  const linha = (txt: string, cor: string, fs: number, k = 1): React.ReactNode => (
    <div style={{ fontFamily: "Baloo", fontSize: fs, lineHeight: 1.1, color: cor, WebkitTextStroke: `${Math.round(fs * 0.14)}px #000`, paintOrder: "stroke fill",
      whiteSpace: "nowrap", textAlign: "center", transform: `scale(${k})`, textShadow: "0 6px 0 rgba(0,0,0,.55)" }}>{txt}</div>
  );
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 196, height: 280, opacity: o }}>
      <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>
      {linha("SUS BILLETES ERAN PERFECTOS", "#ffffff", 68)}
      {linha("POR ESO LO ATRAPARON", "#ffd84a", 88, soco)}
    </AbsoluteFill>
  );
};

const CARTOES: Cartao[] = [
  { src: "p3-reis-retrato-c1925", ext: "png", a: 54.75, b: 56.75, w: 270, titulo: "FOTO REAL · c. 1925", sub: "Artur Alves dos Reis", rot: 3, foco: [0.5, 0.3] },
];

export const Ecs4: React.FC = () => (
  <AbsoluteFill>
    <Film shots={SHOTS} />
    <Gancho />
    <Cartoes cards={CARTOES} />
    <Caption W={PALAVRAS} />
  </AbsoluteFill>
);

registerRoot(() => <Composition id="EdtEcs4" component={Ecs4} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1080} height={1920} />);
