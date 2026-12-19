// Ecos del Tiempo · ECA1, longo asteca (16:9): o velho guerreiro conta ao frei Sahagún por que não matou Cortés.
// Amostra dos 2 primeiros minutos (linhas 0–13): composição EdtEca1Amostra. Sem legenda queimada nem letra na imagem:
// o filme vai ser dublado (as legendas vão separadas, por língua). Capítulo A = 0 → T_B; capítulo B = T_B → FIM.
//   quadros parados: nice -n 19 env CONC=1 bash edt-still.sh src/ecos-del-tiempo/eca1/index.tsx EdtEca1Amostra out/eca1/q/f <quadro,…> 0.4
//   bordas (sem render): bun src/ecos-del-tiempo/eca1/confere.ts
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Film, FPS, setFrame } from "../../ponzi/motor";
import { FIM, FIM_FILME } from "./tempos";
import { SHOTS, SHOTS_FILME } from "./planos";

setFrame(1920, 1080, "edt/eca1/");
const Amostra: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Film shots={SHOTS} />
  </AbsoluteFill>
);
// filme inteiro (≈ 17 min): os mesmos capítulos A e B da amostra + C–H
const Filme: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Film shots={SHOTS_FILME} />
  </AbsoluteFill>
);
registerRoot(() => (
  <>
    <Composition id="EdtEca1Amostra" component={Amostra} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="EdtEca1Filme" component={Filme} durationInFrames={Math.round(FIM_FILME * FPS)} fps={FPS} width={1920} height={1080} />
  </>
));
