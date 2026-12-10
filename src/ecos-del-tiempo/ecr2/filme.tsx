// Ecos del Tiempo · episódio 2 no filme em camadas: «Alcatraz, 1962» (ECR2), o FILME inteiro (o Lucas disse «sim» à amostra
// na Ilha ECR2, 10/12/2026 ≈ 17h45). Dez capítulos (cap0…cap9), tempos ABSOLUTOS da voz do filme em palavras-filme.json
// (narração inteira, pausas apertadas, 584,02 s de voz); aqui só se juntam. Depois da voz, ≈ 18 s de tela final (cap9).
// Cada capítulo exporta SHOTS e CARDS (cartões de prova real). A amostra antiga fica em index.tsx (EdtEcr2Amostra).
//   quadros parados: bash edt-still.sh src/ecos-del-tiempo/ecr2/filme.tsx EdtEcr2Filme <pasta>/f <quadro,…> 0.4
//   render na placa (19h–10h, fila de 3 vagas): bash edt-render.sh ecr2 EdtEcr2Filme 0-<último> out/ecr2/filme.mp4 (ENTRY abaixo)
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { Caption, Film, FPS, setFrame } from "../../ponzi/motor";
import { Evidencias } from "../evidencias";
import type { Card } from "../evidencias";
import * as C0 from "./cap0";
import * as C1 from "./cap1";
import * as C2 from "./cap2";
import * as C3 from "./cap3";
import * as C4 from "./cap4";
import * as C5 from "./cap5";
import * as C6 from "./cap6";
import * as C7 from "./cap7";
import * as C8 from "./cap8";
import * as C9 from "./cap9";
import W from "./palavras-filme.json";

setFrame(1920, 1080, "edt/ecr2/");
export const FIM_VOZ = 584.02;
export const TOTAL = 602; // s: voz + ≈ 18 s de tela final
const CAPS = [C0, C1, C2, C3, C4, C5, C6, C7, C8, C9] as { SHOTS: any[]; CARDS?: Card[] }[];
const SHOTS = CAPS.flatMap((c) => c.SHOTS).sort((a, b) => a.a - b.a);
const CARDS = CAPS.flatMap((c) => c.CARDS ?? []);
type Word = { text: string; start: number; end: number };
const Filme: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Film shots={SHOTS} />
    <Evidencias cards={CARDS} />
    {/* a legenda segura a palavra 0,5 s depois do fim; a última («aquí») não invade a tela final */}
    {useCurrentFrame() / FPS < FIM_VOZ + 0.05 && <Caption W={W as Word[]} top={() => 860} />}
  </AbsoluteFill>
);
registerRoot(() => (
  <Composition id="EdtEcr2Filme" component={Filme} durationInFrames={Math.round(TOTAL * FPS)} fps={FPS} width={1920} height={1080} />
));
