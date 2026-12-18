// ECS7 «Lo tenían agarrado y no lo mataron» (os guerreiros que queriam Cortés vivo) — Short em pé do Ecos del Tiempo
// (1080×1920, 30 fps). Composição EdtEcs7: filme (filme.tsx) + a frase do gancho escrita grande no 1º quadro e de novo no
// fim (laço) + o cartão de prova real do guerreiro-jaguar (o fólio 64r inteiro e o recorte da manta estão dentro do mundo)
// + legenda.
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile, useCurrentFrame } from "remotion";
import { Caption, Film, FPS } from "./motor";
import { Cartoes } from "./cartoes";
import type { Cartao } from "./cartoes";
import { FIM, OURO, PALAVRAS, SHOTS } from "./filme";

const clamp = (v: number) => Math.max(0, Math.min(1, v));

// a frase do gancho, grande, entre 10% e 22% da altura (fora da faixa da legenda): do quadro 0 até 4,85 s e de novo no fim.
// Cor é texto: «NO LO MATARON» no dourado de quem é levado vivo. Soco em «mataron» (3,84).
const Gancho: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const o = t < 10 ? 1 - clamp((t - 4.85) / 0.3) : clamp((t - (FIM - 0.75)) / 0.3);
  if (o <= 0) return null;
  const k = t < 10 && t >= 3.84 ? 1 + 0.16 * Math.exp(-(t - 3.84) / 0.12) : 1;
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

// prova real (PECAS.md): selo exatamente «CÓDICE REAL · 1541»; o recorte tem 285 px: 540 px na tela (1,9×); ≥ 1,5 s legível;
// à esquerda, ao lado do rapaz que acaba de virar jaguar
const CARTOES: Cartao[] = [
  { src: "codice-64r-jaguar", a: 19.15, b: 20.75, w: 540, titulo: "CÓDICE REAL · 1541", sub: "el guerrero jaguar", rot: -3, foco: [0.26, 0.6], lado: "e" },
];

export const Ecs7: React.FC = () => (
  <AbsoluteFill>
    <Film shots={SHOTS} />
    <Gancho />
    <Cartoes cards={CARTOES} />
    <Caption W={PALAVRAS} />
  </AbsoluteFill>
);

registerRoot(() => <Composition id="EdtEcs7" component={Ecs7} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1080} height={1920} />);
