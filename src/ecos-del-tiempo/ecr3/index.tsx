// Ecos del Tiempo · episódio 3 no filme em camadas: «Garbo» (ECR3). Aqui só se juntam os capítulos, a legenda e os
// cartões de prova real. Por enquanto existe o capítulo 0 (a abertura, que é a amostra): composição EdtEcr3Amostra.
//   quadros parados: bash edt-still.sh src/ecos-del-tiempo/ecr3/index.tsx EdtEcr3Amostra <pasta>/f <quadro,…> 0.4
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Caption, Film, FPS, setFrame } from "../../ponzi/motor";
import { Evidencias } from "../evidencias";
import type { Card } from "../evidencias";
import { SHOTS as C0 } from "./cap0";
import W from "./palavras.json";

setFrame(1920, 1080, "edt/ecr3/");
const FIM_AMOSTRA = 42.3;
const VOZ_ATE = 41.0; // a voz do capítulo 0 acaba em 40,82; a legenda não entra no capítulo 1
// Fotos e papéis reais (public/edt/ecr3/arquivo/, licenças em ~/.local/share/my-hub/ecos-camadas/ecr3-garbo/arquivo/LICENCAS.md)
const CARDS: Card[] = [
  { src: "pujol-1941", a: 16.6, b: 19.1, w: 300, titulo: "FOTO REAL · 1941", sub: "Juan Pujol García", rot: 3 },
];
type Word = { text: string; start: number; end: number };
const SHOTS = [...C0].sort((a, b) => a.a - b.a);
const Filme: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Film shots={SHOTS} />
    <Evidencias cards={CARDS} />
    <Caption W={(W as Word[]).filter((w) => w.start < VOZ_ATE)} top={() => 860} />
  </AbsoluteFill>
);
registerRoot(() => (
  <Composition id="EdtEcr3Amostra" component={Filme} durationInFrames={Math.round(FIM_AMOSTRA * FPS)} fps={FPS} width={1920} height={1080} />
));
