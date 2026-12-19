// ECS7 longo «¿Por qué los guerreros aztecas no querían matar a su enemigo?» — Short em pé do Ecos del Tiempo (1080×1920,
// 30 fps, ≈ 2:37). Composição EdtEcs7L: os três capítulos (filme-a/b/c.tsx, um montador cada) + a frase do gancho escrita
// grande no 1º quadro e de novo no fim (laço) + os cartões de prova real de cada capítulo + legenda.
import "../ecs7/medidas";
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile, useCurrentFrame } from "remotion";
import { Caption, Film, FPS } from "../ecs7/motor";
import { Cartoes } from "../ecs7/cartoes";
import { FIM, OURO, PALAVRAS } from "./tempos";
import { SHOTS_A, CARTOES_A } from "./filme-a";
import { SHOTS_B, CARTOES_B } from "./filme-b";
import { SHOTS_C, CARTOES_C } from "./filme-c";

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const MATARON = 6.42; // «mataron.» na voz final

// a frase do gancho, grande, entre 10% e 22% da altura (fora da faixa da legenda): do quadro 0 até 7,0 s e de novo no fim.
const Gancho: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const o = t < 20 ? 1 - clamp((t - 7.0) / 0.3) : clamp((t - (FIM - 0.75)) / 0.3);
  if (o <= 0) return null;
  const k = t < 20 && t >= MATARON ? 1 + 0.16 * Math.exp(-(t - MATARON) / 0.12) : 1;
  const st = (fs: number, cor: string): React.CSSProperties => ({ fontFamily: "Baloo", fontSize: fs, lineHeight: 1.08, color: cor,
    WebkitTextStroke: `${Math.round(fs * 0.14)}px #000`, paintOrder: "stroke fill", whiteSpace: "nowrap", textShadow: "0 6px 0 rgba(0,0,0,.55)" });
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 196, height: 240, opacity: o }}>
      <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>
      <div style={{ textAlign: "center" }}><span style={st(88, "#ffffff")}>LO TENÍAN AGARRADO</span></div>
      <div style={{ textAlign: "center", transform: `scale(${k})` }}><span style={st(100, OURO)}>Y NO LO MATARON</span></div>
    </AbsoluteFill>
  );
};

const SHOTS = [...SHOTS_A, ...SHOTS_B, ...SHOTS_C];
const CARTOES = [...CARTOES_A, ...CARTOES_B, ...CARTOES_C];

export const Ecs7L: React.FC = () => (
  <AbsoluteFill>
    <Film shots={SHOTS} />
    <Gancho />
    <Cartoes cards={CARTOES} />
    <Caption W={PALAVRAS} />
  </AbsoluteFill>
);

registerRoot(() => <Composition id="EdtEcs7L" component={Ecs7L} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1080} height={1920} />);
