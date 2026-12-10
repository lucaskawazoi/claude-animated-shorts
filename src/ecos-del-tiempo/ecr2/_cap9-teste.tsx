// TEMPORÁRIO (montador do cap. 9): o filme só com o cap. 9, para quadros parados enquanto outros capítulos estão em obra. Apagar.
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Caption, Film, FPS, setFrame } from "../../ponzi/motor";
import { Evidencias } from "../evidencias";
import * as C9 from "./cap9";
import W from "./palavras-filme.json";

setFrame(1920, 1080, "edt/ecr2/");
type Word = { text: string; start: number; end: number };
const Filme: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Film shots={C9.SHOTS} />
    <Evidencias cards={C9.CARDS} />
    <Caption W={W as Word[]} top={() => 860} />
  </AbsoluteFill>
);
registerRoot(() => (
  <Composition id="EdtEcr2Filme" component={Filme} durationInFrames={Math.round(602 * FPS)} fps={FPS} width={1920} height={1080} />
));
