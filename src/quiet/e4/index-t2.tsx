// Só o trecho 2 da abertura do ep. 4 (para os quadros de teste de quem monta o trecho; o filme é ./index.tsx).
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Film, FPS, setFrame } from "../../ponzi/motor";
import { Fontes, Grao, Real } from "../pecas";
import { Dias } from "./dia";
import { CARTOES, DIAS, SHOTS } from "./t2";
import TEMPOS from "./tempos.json";

setFrame(1920, 1080, "quiet/");
const C: React.FC = () => (
  <AbsoluteFill>
    <Fontes />
    <Film shots={SHOTS} />
    <Grao />
    <Real cards={CARTOES} />
    <Dias dias={DIAS} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="QuietE4T2" component={C} durationInFrames={Math.round(TEMPOS.FIM * FPS)} fps={FPS} width={1920} height={1080} />);
