// Só o trecho t4 do ep. 4 (para os quadros de teste de quem monta o trecho; quadros absolutos, 66,70 → 129,338 s).
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Film, FPS, setFrame } from "../../ponzi/motor";
import { Fontes, Grao, Real } from "../pecas";
import { Dias } from "../e4/dia";
import { CARTOES, DIAS, SHOTS } from "./t4";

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
registerRoot(() => <Composition id="QuietE4c-t4" component={C} durationInFrames={Math.round(129.338 * FPS)} fps={FPS} width={1920} height={1080} />);
