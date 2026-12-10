// Só o trecho 3 da abertura do ep. 4 (para os quadros de teste de quem monta o trecho; o filme é ./index.tsx).
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Film, FPS, setFrame } from "../../ponzi/motor";
import { Fontes, Grao, Real, Titulo } from "../pecas";
import { Dias } from "./dia";
import { CARTOES, DIAS, SHOTS, TITULO } from "./t3";
import TEMPOS from "./tempos.json";

setFrame(1920, 1080, "quiet/");
const C: React.FC = () => (
  <AbsoluteFill>
    <Fontes />
    <Film shots={SHOTS} />
    <Grao />
    <Real cards={CARTOES} />
    <Dias dias={DIAS} />
    {TITULO ? <Titulo {...TITULO} /> : null}
  </AbsoluteFill>
);
registerRoot(() => <Composition id="QuietE4T3" component={C} durationInFrames={Math.round(TEMPOS.FIM * FPS)} fps={FPS} width={1920} height={1080} />);
