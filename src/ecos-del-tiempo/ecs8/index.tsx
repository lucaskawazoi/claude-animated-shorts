// ECS8 «10 días en una balsa… y su historia cerró un periódico» — Short em pé do Ecos del Tiempo (1080×1920, 30 fps,
// ≈ 2:49). Composição EdtEcs8: os quatro capítulos (filme-a/b/c/d.tsx, um montador cada) + a frase do gancho escrita grande
// no 1º quadro e de novo no fim (laço) + os rótulos de trecho (a pílula do Empty M) + os cartões de prova real + legenda.
// Não edite este arquivo nem tempos.ts/rotulos.tsx/quadro0.tsx (são do coordenador).
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile, useCurrentFrame } from "remotion";
import { Caption, Film, FPS } from "./motor";
import { Cartoes } from "./cartoes";
import { Rotulos } from "./rotulos";
import { FIM, FIM_Q, OURO, PALAVRAS } from "./tempos";
import { SHOTS_A, CARTOES_A, ROTULOS_A } from "./filme-a";
import { SHOTS_B, CARTOES_B, ROTULOS_B } from "./filme-b";
import { SHOTS_C, CARTOES_C, ROTULOS_C } from "./filme-c";
import { SHOTS_D, CARTOES_D, ROTULOS_D } from "./filme-d";

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const SAI = 4.4; // a frase do gancho sai antes de «Pero cuando contó» (4,54): daí em diante o alto é dos rótulos

// a frase do gancho, grande, entre 10% e 22% da altura (fora da faixa da legenda): do quadro 0 até SAI e de novo no fim.
const Gancho: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const o = t < 20 ? 1 - clamp((t - SAI) / 0.3) : clamp((t - (FIM - 0.75)) / 0.3);
  if (o <= 0) return null;
  const st = (fs: number, cor: string): React.CSSProperties => ({ fontFamily: "Baloo", fontSize: fs, lineHeight: 1.08, color: cor,
    WebkitTextStroke: `${Math.round(fs * 0.14)}px #000`, paintOrder: "stroke fill", whiteSpace: "nowrap", textShadow: "0 6px 0 rgba(0,0,0,.55)" });
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 196, height: 240, opacity: o }}>
      <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>
      <div style={{ textAlign: "center" }}><span style={st(96, "#ffffff")}>10 DÍAS EN EL MAR</span></div>
      <div style={{ textAlign: "center" }}><span style={st(100, OURO)}>Y LUEGO, OLVIDADO</span></div>
    </AbsoluteFill>
  );
};

const SHOTS = [...SHOTS_A, ...SHOTS_B, ...SHOTS_C, ...SHOTS_D];
const CARTOES = [...CARTOES_A, ...CARTOES_B, ...CARTOES_C, ...CARTOES_D];
const ROTULOS = [...ROTULOS_A, ...ROTULOS_B, ...ROTULOS_C, ...ROTULOS_D];

export const Ecs8: React.FC = () => (
  <AbsoluteFill>
    <Film shots={SHOTS} />
    <Gancho />
    <Rotulos itens={ROTULOS} />
    <Cartoes cards={CARTOES} />
    <Caption W={PALAVRAS} />
  </AbsoluteFill>
);

registerRoot(() => <Composition id="EdtEcs8" component={Ecs8} durationInFrames={FIM_Q} fps={FPS} width={1080} height={1920} />);
