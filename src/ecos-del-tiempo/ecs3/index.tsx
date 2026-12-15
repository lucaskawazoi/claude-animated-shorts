// ECS3 «La huella de la Mona Lisa» — Short em pé do Ecos del Tiempo (1080×1920, 30 fps). Composição EdtEcs3:
// filme (filme.tsx) + a frase do gancho escrita grande no 1º quadro e de novo no fim (laço) + o estouro do magnésio +
// cartões FOTO REAL + legenda palavra a palavra.
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile, useCurrentFrame } from "remotion";
import { Caption, Film, FPS } from "../vertical/motor";
import { Cartoes } from "./cartoes";
import type { Cartao } from "./cartoes";
import { FIM, PALAVRAS, SHOTS } from "./filme";

const clamp = (v: number) => Math.max(0, Math.min(1, v));

// a frase do gancho, grande, fora da faixa da legenda (10–22% da altura: as letras começam na linha segura de 10%): do quadro 0 até 4,65 s, e de novo no fim, para
// o último quadro ser o primeiro. «Y NO LES SIRVIÓ» dá um soco no «no» (3,02 s).
const Gancho: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const o = t < 5 ? 1 - clamp((t - 4.45) / 0.2) : clamp((t - 69.15) / 0.3);
  if (o <= 0) return null;
  const soco = t < 5 && t >= 3.02 ? 1 + 0.18 * Math.exp(-(t - 3.02) / 0.12) : 1;
  const linha = (txt: string, cor: string, k = 1): React.ReactNode => (
    <div style={{ fontFamily: "Baloo", fontSize: 104, lineHeight: 1.08, color: cor, WebkitTextStroke: "14px #000", paintOrder: "stroke fill", whiteSpace: "nowrap",
      textAlign: "center", transform: `scale(${k})`, textShadow: "0 6px 0 rgba(0,0,0,.55)" }}>{txt}</div>
  );
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 186, height: 300, opacity: o }}>
      <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>
      {linha("TENÍAN SU HUELLA", "#ffffff")}
      {linha("Y NO LES SIRVIÓ", "#ffd84a", soco)}
    </AbsoluteFill>
  );
};

// o magnésio do fotógrafo da polícia (13,94 s): a tela inteira estoura de branco e volta em 0,3 s
const Magnesio: React.FC = () => {
  const t = useCurrentFrame() / FPS, p = t - 13.94;
  if (p < 0 || p > 0.32) return null;
  return <AbsoluteFill style={{ background: "#fffaf0", opacity: 0.85 * (1 - p / 0.32) }} />;
};

const CARTOES: Cartao[] = [
  { src: "p1-parede-vazia-1911", a: 8.85, b: 10.45, w: 300, titulo: "FOTO REAL · 1911", sub: "La pared vacía del Louvre", rot: 3, foco: [0.5, 0.5] },
  { src: "p9-homolle", a: 19.85, b: 21.95, w: 280, titulo: "FOTO REAL · c. 1910", sub: "Director de los museos", rot: -3, foco: [0.5, 0.28] },
  { src: "p8-geri-1913", ext: "png", a: 38.35, b: 40.2, w: 280, titulo: "FOTO REAL · 1913", sub: "El anticuario", rot: 3, foco: [0.5, 0.25] },
  { src: "p12-joconde-reconnue-1913", ext: "png", a: 43.2, b: 44.72, w: 330, titulo: "FOTO REAL · 1913", sub: "La Mona Lisa, encontrada", rot: -2, foco: [0.5, 0.45] },
];

export const Ecs3: React.FC = () => (
  <AbsoluteFill>
    <Film shots={SHOTS} />
    <Magnesio />
    <Gancho />
    <Cartoes cards={CARTOES} />
    <Caption W={PALAVRAS} />
  </AbsoluteFill>
);

registerRoot(() => <Composition id="EdtEcs3" component={Ecs3} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1080} height={1920} />);
