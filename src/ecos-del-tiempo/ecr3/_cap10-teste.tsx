// TEMPORÁRIO: o filme do ECR3 só com o capítulo 10, para quadros parados enquanto os outros capítulos estão em obra.
// Tempos ABSOLUTOS (quadro = segundo do filme × 30). Apagado pela sessão do canal quando filme.tsx empacotar inteiro.
//   bash edt-still.sh src/ecos-del-tiempo/ecr3/_cap10-teste.tsx EdtEcr3Cap <pasta>/f <quadro,…> <escala>
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Caption, Film, FPS, setFrame } from "../../ponzi/motor";
import { Evidencias } from "../evidencias";
import type { Card } from "../evidencias";
import * as C from "./cap10";
import W from "./palavras.json";

setFrame(1920, 1080, "edt/ecr3/");
type Word = { text: string; start: number; end: number };
const Filme: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Film shots={C.SHOTS} />
    <Evidencias cards={((C as { CARDS?: Card[] }).CARDS ?? [])} />
    <Caption W={W as Word[]} top={() => 860} />
  </AbsoluteFill>
);
registerRoot(() => (
  <Composition id="EdtEcr3Cap" component={Filme} durationInFrames={Math.round(710 * FPS)} fps={FPS} width={1920} height={1080} />
));
