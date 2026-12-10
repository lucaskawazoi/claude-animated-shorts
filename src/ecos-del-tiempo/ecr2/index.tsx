// Ecos del Tiempo · episódio 2 no filme em camadas: «Alcatraz, 1962» (ECR2). Aqui só se juntam os capítulos, a legenda e
// os cartões de prova real. Por enquanto existe o capítulo 0 (a abertura, que é a amostra): composição EdtEcr2Amostra.
//   quadros parados: bash edt-still.sh src/ecos-del-tiempo/ecr2/index.tsx EdtEcr2Amostra <pasta>/f <quadro,…> 0.4
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Caption, Film, FPS, setFrame } from "../../ponzi/motor";
import { Evidencias } from "../evidencias";
import type { Card } from "../evidencias";
import { SHOTS as C0 } from "./cap0";
import W from "./palavras.json";

setFrame(1920, 1080, "edt/ecr2/");
const FIM_AMOSTRA = 55.5;
// Fotos e papéis reais (public/edt/ecr2/arquivo/, licenças em ~/.local/share/my-hub/ecos-camadas/ecr2-alcatraz/arquivo/LICENCAS.md)
const CARDS: Card[] = [
  { src: "cabeca-fbi", a: 5.6, b: 9.1, w: 360, titulo: "FOTO REAL · FBI, 1962", sub: "La cabeza falsa de la celda 150", rot: 3 },
  { src: "sol-fuga", a: 15.2, b: 17.8, w: 640, titulo: "DIARIO REAL · 15 JUN 1962", sub: "El Sol, Phoenix: «…con cucharas que habían robado del comedor»", rot: -2 },
  { src: "sol-ahogaron", a: 19.6, b: 21.25, w: 430, titulo: "DIARIO REAL · 22 JUN 1962", sub: "El Sol, Phoenix (Arizona)", rot: 2 },
  { src: "john-1960", a: 26.4, b: 29.3, w: 300, titulo: "FOTO REAL · 1960", sub: "John Anglin, preso 1476", rot: 3 },
  { src: "john-84", a: 30.9, b: 33.5, w: 300, titulo: "RETRATO DEL FBI · 2014", sub: "Así se vería a los 84 años", rot: -3 },
];
type Word = { text: string; start: number; end: number };
const SHOTS = [...C0].sort((a, b) => a.a - b.a);
const Filme: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Film shots={SHOTS} />
    <Evidencias cards={CARDS} />
    <Caption W={W as Word[]} top={() => 860} />
  </AbsoluteFill>
);
registerRoot(() => (
  <Composition id="EdtEcr2Amostra" component={Filme} durationInFrames={Math.round(FIM_AMOSTRA * FPS)} fps={FPS} width={1920} height={1080} />
));
