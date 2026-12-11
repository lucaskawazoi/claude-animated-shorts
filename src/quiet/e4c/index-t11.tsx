// Só o trecho t11 do ep. 4 (533,014 → 609,161 s), para os quadros de teste de quem monta o trecho; quadros absolutos.
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Film, FPS, setFrame } from "../../ponzi/motor";
import { Fontes, Grao, Real } from "../pecas";
import { Dias } from "../e4/dia";
import { CARTOES, DIAS, FIM, SHOTS } from "./t11";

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
registerRoot(() => <Composition id="QuietE4c-t11" component={C} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1920} height={1080} />);
